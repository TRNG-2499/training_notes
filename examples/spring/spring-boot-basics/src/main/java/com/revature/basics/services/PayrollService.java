package com.revature.basics.services;

import com.revature.basics.model.Paycheck;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
/*
 * Why a separate service? Spring's @Transactional works through a proxy.
 * Propagation settings are only applied when one bean calls ANOTHER bean.
 * If PaycheckService called its own @Transactional methods (this.method()),
 * the call would bypass the proxy and the propagation setting would be ignored.
 *
 * Both methods below process a batch of paychecks. Suppose the batch is:
 *   [valid, INVALID (gross < net), valid]
 * The ONLY difference between the two methods is which PaycheckService method
 * they call - and the results are very different.
 */
@Service
public class PayrollService {

    private static final Logger log = LoggerFactory.getLogger(PayrollService.class);

    private final PaycheckService paycheckService;

    public PayrollService(PaycheckService paycheckService) {
        this.paycheckService = paycheckService;
    }

    public record PayrollRunResult(List<Paycheck> created, List<String> failures) {}

    /*
     * Each createValidatedPaycheck() call JOINS this method's transaction.
     * When the invalid paycheck throws, Spring marks the SHARED transaction
     * as "rollback-only" - even though we catch the exception below.
     *
     * Result: when this method tries to commit, Spring throws an
     * UnexpectedRollbackException and NONE of the paychecks are saved,
     * including the valid ones.
     */
    @Transactional
    public PayrollRunResult runPayrollAllOrNothing(List<Paycheck> paychecks) {
        List<Paycheck> created = new ArrayList<>();
        List<String> failures = new ArrayList<>();

        for (Paycheck paycheck : paychecks) {
            try {
                created.add(paycheckService.createValidatedPaycheck(paycheck));
            } catch (IllegalStateException e) {
                // Catching the exception does NOT save us here -
                // the shared transaction is already doomed.
                log.warn("Paycheck for employee {} failed: {}", paycheck.getEmpId(), e.getMessage());
                failures.add("Employee " + paycheck.getEmpId() + ": " + e.getMessage());
            }
        }
        return new PayrollRunResult(created, failures);
        // <-- commit happens here and throws UnexpectedRollbackException
    }

    /*
     * Each createValidatedPaycheckInNewTransaction() call SUSPENDS this
     * method's transaction and runs in a brand new one, which commits
     * (or rolls back) on its own as soon as that call returns.
     *
     * Result: the two valid paychecks are saved, the invalid one is rolled
     * back by itself, and this method returns a normal summary.
     */
    @Transactional
    public PayrollRunResult runPayrollIndependently(List<Paycheck> paychecks) {
        List<Paycheck> created = new ArrayList<>();
        List<String> failures = new ArrayList<>();

        for (Paycheck paycheck : paychecks) {
            try {
                created.add(paycheckService.createValidatedPaycheckInNewTransaction(paycheck));
            } catch (IllegalStateException e) {
                // Here, catching the exception DOES isolate the failure -
                // only the inner (new) transaction was rolled back.
                log.warn("Paycheck for employee {} failed: {}", paycheck.getEmpId(), e.getMessage());
                failures.add("Employee " + paycheck.getEmpId() + ": " + e.getMessage());
            }
        }
        return new PayrollRunResult(created, failures);
    }
}
