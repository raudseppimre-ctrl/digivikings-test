package com.digivikings.homework.dto.request;

import lombok.Getter;
import lombok.Setter;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

@Getter
@Setter
public class CreateSectorRequestDto {

    @NotBlank
    private String name;

    private Long parentId;
}