package com.revature.basics.controllers;

import com.revature.basics.model.Employee;
import com.revature.basics.repository.EmployeeRepository;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.List;

/*
 * The @Controller annotation registers the class as a Controller
 * Bean.
 *
 * It tells Spring that there are methods within this Bean that
 * will have RequestMapping annotations (or the conveneince annotations
 * for different HTTP methods - more on this later). When an endpoint
 * associated with that annotation is reached via a web browser/
 * async call from a front-end. It will call that method's functionality
 */
@Controller
public class EmployeeBasicController {

    private final EmployeeRepository employeeRepository;

    public EmployeeBasicController(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    // The 'value' attribute of the @RequestMapping annotation
    // denotes the URL endpoint
    // The 'method' attribute determines which valid HTTP methods
    // are associated with this method.
    // This means that you can have the same endpoint process different
    // functionality, depending on the type of HTTP method (i.e. POST: /basics/broken/)
    @RequestMapping(value = "/basics/broken", method = RequestMethod.GET)
    public String brokenView() {
        // Note: This will cause an error because I don't have any
        // 'views' registered on my application named 'employee-view'
        // We won't be covering how to do this in Java since we are
        // creating a REST api
        return "employee-view";
    }

    /*
     * Note: If you want the ResponseBody to produce a different type
     * you can explicitly reference the MediaType within a Request method
     * annotation, such as 'RequestMapping' or 'GetMapping':
     *      @GetMapping(value = "endpoint...", produces = MediaType.SomeTypeHere)
     *
     * Note: For your REST APIs just using a ResponseBody is sufficient
     *      i.e. returning data as a JSON in the response's body)
     */
    @RequestMapping(value = "/basics/view",
            method = RequestMethod.GET,
            produces = MediaType.TEXT_HTML_VALUE)
    @ResponseBody
    public String plainView() {
        return "<h1>Basic View</h1><p>This was returned from my Spring App as a Basic/plain view</p>";
    }

    // ReponseBody serializes the response data into the body of the response
    // This will return the list of Employees as a JSON
    @RequestMapping(value = "/basics/employee-data", method = RequestMethod.GET)
    @ResponseBody
    public List<Employee> getEmployeeData() {
        return employeeRepository.findAll();
    }


}
