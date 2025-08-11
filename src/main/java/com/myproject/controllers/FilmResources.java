package com.myproject.controllers;

import java.util.List;

import org.eclipse.microprofile.openapi.annotations.Operation;
import org.eclipse.microprofile.openapi.annotations.responses.APIResponse;
import org.eclipse.microprofile.openapi.annotations.responses.APIResponses;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.myproject.dto.Film;
import com.myproject.service.FilmService;

import jakarta.inject.Inject;
import jakarta.validation.Valid;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

@Path("/")
public class FilmResources {

    @Inject
    FilmService filmService;

    @POST
    @Path("/create/film")
    @Produces(MediaType.APPLICATION_JSON)
    @Consumes(MediaType.APPLICATION_JSON)
    @Operation(summary = "Create a new film", description = "Creates a new film in the system.")
    @APIResponses({
        @APIResponse(responseCode = "201", description = "Film created successfully"),
        @APIResponse(responseCode = "400", description = "Validation error"),
        @APIResponse(responseCode = "500", description = "Internal server error")
    })
    public Response createFilm(@Valid Film film) {

        Film savedFilm = filmService.save(film);

        return Response.status(Response.Status.CREATED)
                .entity(savedFilm)
                .build();
            
            
    }

    @GET
    @Path("/films")
    @Produces(MediaType.APPLICATION_JSON)
    @Operation(summary = "Get all films", description = "Retrieves all films from the database")
    @APIResponses({
        @APIResponse(responseCode = "200", description = "Films retrieved successfully"),
        @APIResponse(responseCode = "500", description = "Internal server error")
    })
    public Response getAllFilms(){
        List<Film> films = filmService.getAllFilms();
        return Response.status(Response.Status.OK)
                .entity(films)
                .build();
    }

    @GET
    @Path("/film/{id}")
    @Produces(MediaType.APPLICATION_JSON)
    @Operation(summary = "Get film by id", description = "Retrieves a film from the database")
    @APIResponses({
        @APIResponse(responseCode = "200", description = "Films retrieved successfully"),
        @APIResponse(responseCode = "500", description = "Internal server error")
    })
    public Response getFilmById(@PathParam("id") Long id){
        Film film = filmService.getFilmById(id);
        return Response.status(Response.Status.OK)
                .entity(film)
                .build();
    }

    @DELETE
    @Path("/film/{id}")
    @Produces(MediaType.APPLICATION_JSON)
    @Operation(summary = "Delete film by id", description = "Delete a film from the database")
    @APIResponses({
        @APIResponse(responseCode = "200", description = "Films retrieved successfully"),
        @APIResponse(responseCode = "500", description = "Internal server error")
    })
    public Response deleteFilmById(@PathParam("id") Long id){
        filmService.deleteFilmById(id);
        return Response.status(Response.Status.OK)
                .build();
    }

    @PUT
    @Path("/film/{id}")
    @Produces(MediaType.APPLICATION_JSON)
    @Consumes(MediaType.APPLICATION_JSON)
    @Operation(summary = "Update film by id", description = "Update a film from the database")
    @APIResponses({
        @APIResponse(responseCode = "200", description = "Films update successfully"),
        @APIResponse(responseCode = "500", description = "Internal server error"),
        @APIResponse(responseCode = "400", description = "Validation error"),

    })
    public Response updateFilm(@PathParam("id") Long id, @Valid Film film) throws JsonProcessingException {

        Film updatedFilm = filmService.updateById(id,film);

        return Response.status(Response.Status.OK)
                .entity(updatedFilm)
                .build();
            
            
    }
}
