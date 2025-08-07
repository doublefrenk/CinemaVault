package com.myproject.repository;


import com.myproject.dao.FilmEntity;

import io.quarkus.hibernate.orm.panache.PanacheRepository;
import jakarta.enterprise.context.ApplicationScoped;

@ApplicationScoped
public class FilmRepository implements PanacheRepository<FilmEntity>{
    
}
