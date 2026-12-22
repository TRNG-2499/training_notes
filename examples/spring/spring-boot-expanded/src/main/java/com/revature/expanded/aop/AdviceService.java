package com.revature.expanded.aop;

import org.springframework.stereotype.Service;

/*
 * This service is used as part of the 'AdviceServiceAspect'
 * example. The processData method is called by the AdviceController
 * and is used to showcase each type of Advice available.
 *
 * See AdviceServiceAspect.java for more details.
 */
@Service
public class AdviceService {

    public String processData(double value) {
        if (value <= 0) {
            throw new RuntimeException("Amount must be positive");
        }

        /*
         * This method is called directly! - This doesn't go through the Proxy
         *
         * When you call other methods within the same class (bypassing the proxy)
         * this can cause some bugs with your Aspects and @Advice code! be aware
         * of this interaction!
         */
        otherMethod();

        return "The data provided: [" + value + "] was processed successfully";
    }


    public void otherMethod() {
        System.out.println("This is doing something else...");
    }
}


