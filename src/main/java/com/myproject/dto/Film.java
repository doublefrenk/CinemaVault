package com.myproject.dto;

import java.time.LocalDate;

import org.eclipse.microprofile.openapi.annotations.media.Schema;

import com.myproject.dto.enums.Genre;
import com.myproject.validations.ValidReleaseDate;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Schema(description = "Film")
public class Film {
    @Schema(hidden = true)
    private Long id;

    @NotBlank(message = "Title cannot be blank")
    @Size(max = 100, message = "Title cannot exceed 100 characters")
    @Schema(description = "Film title", example = "Guerre Stellari", required = true)
    private String title;

    @NotBlank(message = "Plot cannot be blank")
    @Size(max = 500, message = "Plot cannot exceed 500 characters")
    @Schema(description = "Film plot", example = "Spazio, Forza, spade laser...zoom zoom", required = true)
    private String plot;

    @NotBlank(message = "Director cannot be blank")
    @Size(max = 100, message = "Director cannot exceed 100 characters")
    @Schema(description = "Film director", example = "George Lucas", required = true)
    private String director;

    @NotNull(message = "Genre cannot be blank")
    @Schema(description = "Film genre", example = "SCIENCE_FICTION", required = true)
    private Genre genre;

    @ValidReleaseDate
    @Schema(description = "Film release date", example = "2024-07-15", required = true)
    private LocalDate releaseDate;

    public String getTitle() {
        return title;
    }
    public void setTitle(String title) {
        this.title = title;
    }
    public String getPlot() {
        return plot;
    }
    public void setPlot(String plot) {
        this.plot = plot;
    }
    public String getDirector() {
        return director;
    }
    public void setDirector(String director) {
        this.director = director;
    }
    public Genre getGenre() {
        return genre;
    }
    public void setGenre(Genre genre) {
        this.genre = genre;
    }
    public LocalDate getReleaseDate() {
        return releaseDate;
    }
    public void setReleaseDate(LocalDate releaseDate) {
        this.releaseDate = releaseDate;
    }
    
    public Film() {
    }
    public Film(String title, String plot, String director, Genre genre, LocalDate releaseDate) {
        this.title = title;
        this.plot = plot;
        this.director = director;
        this.genre = genre;
        this.releaseDate = releaseDate;
    }
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    
    
}
