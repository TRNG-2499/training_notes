package com.revature.basics.services;

import com.revature.basics.exceptions.PaycheckNotFoundException;
import com.revature.basics.model.Paycheck;
import com.revature.basics.repository.PaycheckRepository;
import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class PaycheckService {

    private final PaycheckRepository paycheckRepository;
    private final Counter paychecksCreatedCounter;

    public PaycheckService(PaycheckRepository paycheckRepository, MeterRegistry meterRegistry) {
        this.paycheckRepository = paycheckRepository;

        /*
         * This Example showcases how we can create a Counter metric for
         * Actuator. - Note, we could have created this method in the dedicated
         * 'actuator.paychecks.PaycheckMetrics' class and exposed this Counter
         * for you here, but I have just included it here for simplicity.
         */
        this.paychecksCreatedCounter = Counter.builder("paychecks.created")
                .description("Total number of paychecks created via the API")
                .register(meterRegistry);
    }

    public List<Paycheck> getAllPaychecks() {
        return paycheckRepository.findAll();
    }

    public Page<Paycheck> getPaychecksPaged(Pageable pageable) {
        // findAll(Pageable) - inherited from PagingAndSortingRepository,
        // via JpaRepository. Spring builds the Pageable object
        // automatically from query parameters like "page", "size", and
        // "sort" -- no manual parsing required.
        return paycheckRepository.findAll(pageable);
    }

    public Paycheck getPaycheckById(Integer id) {
        return paycheckRepository.findById(id)
                .orElseThrow(() -> new PaycheckNotFoundException(id));
    }

    public List<Paycheck> getPaychecksByEmployee(Integer empId) {
        return paycheckRepository.findByEmpId(empId);
    }

    public List<Paycheck> getPaychecksForEmployeeSortedByNetPay(Integer empId) {
        return paycheckRepository.findByEmpIdOrderByNetPayDesc(empId);
    }

    public List<Paycheck> getHighEarningPaychecks(BigDecimal minGrossPay) {
        return paycheckRepository.findByGrossPayGreaterThan(minGrossPay);
    }

    // This service method performs more than just a call to our Repository
    // It also makes an update to our Actuator's health metrics
    public Paycheck createPaycheck(Paycheck paycheck) {
        Paycheck saved = paycheckRepository.save(paycheck);

        /*
         * We increment the counter only after a successful creation
         */
        paychecksCreatedCounter.increment();
        return saved;
    }

    /*
     * This simple example is used to illustrate '@Transactional' on
     * a method. On its own, this only performs a single operation on the
     * database (save) so @Transactional isn't strictly required here.
     *
     * PROPAGATION DEMO (REQUIRED - the default):
     * When this is called from ANOTHER transactional bean
     * (see PayrollService.runPayrollAllOrNothing), it JOINS the caller's
     * transaction. If it throws, the caller's whole transaction is marked
     * rollback-only - even if the caller catches the exception.
     */
    @Transactional
    public Paycheck createValidatedPaycheck(Paycheck paycheck) {
        if (paycheck.getGrossPay().compareTo(paycheck.getNetPay()) < 0) {
            // This will trigger an automatic rollback of anything
            // else this method may have already done.
            throw new IllegalStateException("Gross pay cannot be less than net pay");
        }
        return paycheckRepository.save(paycheck);
    }

    /*
     * PROPAGATION DEMO (REQUIRES_NEW):
     * Identical logic to the method above, but it ALWAYS runs in its own
     * brand new transaction. Any caller's transaction is suspended while
     * this runs, and this commits or rolls back independently of the caller.
     * (see PayrollService.runPayrollIndependently)
     */
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public Paycheck createValidatedPaycheckInNewTransaction(Paycheck paycheck) {
        validateGrossVsNet(paycheck);
        return paycheckRepository.save(paycheck);
    }

    // Shown ONLY to illustrate the checked-exception exception to the
    // default rollback rule
    @Transactional(rollbackFor = Exception.class)
    // Without "rollbackFor" specified above, a checked Exception thrown
    // from this method would NOT trigger a rollback by default --
    // rollbackFor explicitly widens the rule to include it.
    public Paycheck createPaycheckStrict(Paycheck paycheck) throws Exception {
        if (paycheck.getHoursWorked() == null) {
            throw new Exception("Hours worked is required"); // a CHECKED exception
        }
        return paycheckRepository.save(paycheck);
    }


    private void validateGrossVsNet(Paycheck paycheck) {
        if (paycheck.getGrossPay().compareTo(paycheck.getNetPay()) < 0) {
            // A RuntimeException - triggers an automatic rollback
            throw new IllegalStateException("Gross pay cannot be less than net pay");
        }
    }
}
