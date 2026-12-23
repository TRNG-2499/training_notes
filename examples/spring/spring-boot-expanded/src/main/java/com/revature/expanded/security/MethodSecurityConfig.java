package com.revature.expanded.security;

import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

/*
 * The 'EnableMethodSecurity' annotation is required to allow the use of
 * the '@PreAuthorize' annotation anywhere in the project
 */
@Configuration
@EnableMethodSecurity   // You must have this annotation on an @Configuration annotated
                        // bean in order for Spring Security to allow Method-level Authorizatino
                        // code to be supported (i.e. '@PreAuthorize')
public class MethodSecurityConfig {
}
