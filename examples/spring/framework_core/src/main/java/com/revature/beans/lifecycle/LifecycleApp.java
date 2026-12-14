package com.revature.beans.lifecycle;

import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class LifecycleApp {
    public static void main(String[] args) {
        // Note: This AnnotationConfigApplicationContext is using the LifecycleAppConfig.java class in
        // order to configure our Spring Bean for this demo. See the config package for more details on
        // providing the meta-data configuration for Spring Beans
        AnnotationConfigApplicationContext appContext = new AnnotationConfigApplicationContext(LifecycleAppConfig.class);

        // When a bean is created, the lifecycle methods are called - this will occur either
        // eagerly or lazily depending on which IoC Container is being used.
        // (BeanFactory - lazy | ApplicationContext - eager)
        LifecycleBean lifecycleBean = appContext.getBean(LifecycleBean.class);
        System.out.println("[Stage 4]Bean retrieved and ready for use");

        /*
         * Note: Destruction callback will not run automatically when a java program ends
         * they specifically run the ApplicationContext itself is closed. Calling close()
         * on the appContext is what triggers the destroy method calls
         */
        appContext.close();
    }
}
