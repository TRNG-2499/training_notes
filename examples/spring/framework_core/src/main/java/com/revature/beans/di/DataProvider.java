package com.revature.beans.di;

import org.springframework.stereotype.Component;

/*
    This class just represents a bean that Spring's IoC container will
    manage, that specifically will be injected into one of three different
    services (ConstructorInjectedService | SetterInjectedService | FieldInjectedService)

    Think of this as the '@Repository' bean stand-in
 */
@Component
public class DataProvider {
    public String fetch(String service) {
        return "Data From DataProvider Bean, fetched by: " + service;
    }
}
