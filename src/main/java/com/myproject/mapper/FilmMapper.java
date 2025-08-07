package com.myproject.mapper;

import java.util.List;

import org.mapstruct.Mapper;
import org.mapstruct.MappingConstants;

import com.myproject.dao.FilmEntity;
import com.myproject.dto.Film;

@Mapper(componentModel = MappingConstants.ComponentModel.JAKARTA_CDI)
public interface FilmMapper {
    
    FilmEntity toEntity(Film film);

    Film toDto(FilmEntity filmEntity);

    List<Film> toDtoList(List<FilmEntity> filmEntities);

    List<FilmEntity> toEntityList(List<Film> films);
      
}
