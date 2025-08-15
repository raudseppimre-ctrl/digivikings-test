package com.digivikings.homework.dto.response;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class SectorTreeResponseDto {
    private Long id;
    private String name;
    private List<SectorTreeResponseDto> children;
}
