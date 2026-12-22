package com.revature.basics.repository;

import com.revature.basics.model.Sample;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;


public interface SampleRepository extends JpaRepository<Sample, Integer> {
    /*
        find()
        findById()
        findAll()
        save()
        count()
        update()
        merge()
        deleteById()
     */

    // Creating a derived query method using the naming conventions expected by
    // Spring Data (findBy...ExtraProperties/Criteria...)
//    Optional<Sample> findByNameIgnoreCase(String name); // This gives an error because 'Sample' does not have a 'Name' field, only 'firstName' and 'lastName'
}
