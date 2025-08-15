package com.digivikings.homework.dto.request;

import javax.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
public class UpdateSectorRequestDto {

    @Size(min = 2, max = 50)
    private String name;

    private Long parentId;
}
