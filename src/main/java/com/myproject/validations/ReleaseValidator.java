package com.myproject.validations;

import java.time.DayOfWeek;
import java.time.LocalDate;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class ReleaseValidator implements ConstraintValidator<ValidReleaseDate, LocalDate> {

    @Override
    public boolean isValid(LocalDate value, ConstraintValidatorContext context) {
        if (value == null) {
            return true;
        }
        
        LocalDate minDate = LocalDate.of(1900, 1, 1); 
        LocalDate maxDate = LocalDate.now(); 
        
        if(value.isBefore(minDate) || value.isAfter(maxDate)){
            context.disableDefaultConstraintViolation();
            context.buildConstraintViolationWithTemplate("Release date must be between 1900 and current date")
                .addConstraintViolation();
                return false;
        }

        DayOfWeek dayOfWeek = value.getDayOfWeek();
        if(dayOfWeek == DayOfWeek.SATURDAY || dayOfWeek == DayOfWeek.SUNDAY){
            context.disableDefaultConstraintViolation();
            context.buildConstraintViolationWithTemplate("Release date cannot be a weekend day")
            .addConstraintViolation();
            return false;
        }

        return true;
        
    }

    
}
