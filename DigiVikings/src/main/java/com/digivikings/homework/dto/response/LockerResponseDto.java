package com.digivikings.homework.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class LockerResponseDto {
    private Long id;
    private String name;
    private String timezone;
}