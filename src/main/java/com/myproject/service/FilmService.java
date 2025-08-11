package com.myproject.service;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.myproject.dao.FilmEntity;
import com.myproject.dto.Film;
import com.myproject.exception.ClientException;
import com.myproject.exception.InternalServerException;
import com.myproject.mapper.FilmMapper;
import com.myproject.repository.FilmRepository;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;

@ApplicationScoped
public class FilmService {

    private static final Logger LOGGER = LoggerFactory.getLogger(FilmService.class);

    @Inject
    FilmRepository filmRepository;

    @Inject
    FilmMapper filmMapper;

    @Inject
    ObjectMapper objectMapper;

    @Transactional
    public Film save(Film film){
        try {
            FilmEntity filmEntity = filmMapper.toEntity(film);
            filmRepository.persist(filmEntity);
            Film savedFilm = filmMapper.toDto(filmEntity);

            String filmJson = objectMapper.writeValueAsString(savedFilm);

            LOGGER.info("Film saved successfully - Saved Film: {}", filmJson);

            return savedFilm;

        } catch (Exception e) {
            throw new InternalServerException(
                e.getMessage(),
                e,
                "FILM_SERVICE_ERROR",
                "An error occurred while saving the film: " + film.getTitle()
            );
        }
        
    }

    public List<Film> getAllFilms(){
        try {
            List<FilmEntity> filmEntities = filmRepository.findAll().list();
            return filmMapper.toDtoList(filmEntities);  
        } catch (Exception e) {
            throw new InternalServerException(
                e.getMessage(),
                e,
                "FILM_SERVICE_ERROR",
                "An error occurred while listing all films."
            );
        }
        
    }

    public Film getFilmById(Long id){
        return filmRepository.findByIdOptional(id)
            .map(filmEntityOpt -> {
                Film filmDto = filmMapper.toDto(filmEntityOpt);
                LOGGER.info("Film retrieved successfully - Film: {}", filmDto.getTitle());
                return filmDto;
            }).orElseThrow(() -> 
                new ClientException(
                    "Film not found with id: " + id,
                    "FILM_NOT_FOUND",
                    "The film with the specified ID does not exist."
                )
            );
    }

    @Transactional
    public void deleteFilmById(Long id){
        FilmEntity filmEntity = filmRepository.findById(id);

        if(filmEntity == null){
            throw new ClientException(
                    "Film not found with id: " + id,
                    "FILM_NOT_FOUND",
                    "The film with the specified ID does not exist."
                );
        }

        filmRepository.delete(filmEntity);
            
    }

    @Transactional
    public Film updateById(Long id, Film film) throws JsonProcessingException {
        try {
            FilmEntity filmEntity = filmRepository.findById(id);

            if(filmEntity == null){
                throw new ClientException(
                        "Film not found with id: " + id,
                        "FILM_NOT_FOUND",
                        "The film with the specified ID does not exist."
                    );
            }

            filmEntity.setTitle(film.getTitle());
            filmEntity.setPlot(film.getPlot());
            filmEntity.setReleaseDate(film.getReleaseDate());
            filmEntity.setGenre(film.getGenre());
            filmEntity.setDirector(film.getDirector());

            filmRepository.persist(filmEntity);
            Film savedFilm = filmMapper.toDto(filmEntity);

            String filmJson = objectMapper.writeValueAsString(savedFilm);

            LOGGER.info("Film update successfully - Saved Film: {}", filmJson);

            return savedFilm;
        } catch (Exception e) {
            throw new InternalServerException(
                e.getMessage(),
                e,
                "FILM_SERVICE_ERROR",
                "An error occurred while saving the film: " + film.getTitle()
            );
        }
        
            
    }
    
}
