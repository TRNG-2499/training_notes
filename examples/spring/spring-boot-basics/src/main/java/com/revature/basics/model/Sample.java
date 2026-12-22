package com.revature.basics.model;

import jakarta.persistence.Entity;
import lombok.Data;
import jakarta.persistence.Id;

@Entity
@Data
public class Sample {
    @Id
    Integer uniqueIdentifier;

    String firstName;
    String lastName;
}
