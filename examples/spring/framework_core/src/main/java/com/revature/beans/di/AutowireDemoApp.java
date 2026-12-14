package com.revature.beans.di;

import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;


public class AutowireDemoApp {

    @Configuration
    @ComponentScan(basePackages = "com.revature.beans.di")
    static class ScanConfig { }

    public static void main(String[] args) {
        // I am creating my Application Context (specifically, I am using the 'AnnotationConfigApplicationContext'
        // implementation - this implementation is used with beans Annotated with Stereotype anntoations
        // (@Component, @Service, @Repository...)
        // Notice - This is the ONLY object that I (as the developer) am creating
        // This appContext & Spring will create all other bean objects as needed
        ApplicationContext appContext = new AnnotationConfigApplicationContext(ScanConfig.class);

        // I am not telling Spring exactly how/when to create objects, the IoC container
        // is doing that!
        ConstructorInjectedService cis = appContext.getBean(ConstructorInjectedService.class);
        SetterInjectedService sis = appContext.getBean(SetterInjectedService.class);
        FieldInjectedService fis = appContext.getBean(FieldInjectedService.class);

        cis.report();
        sis.report();
        fis.report();
    }
}
