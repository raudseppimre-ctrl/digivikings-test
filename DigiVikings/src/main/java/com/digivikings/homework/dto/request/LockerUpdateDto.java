package com.digivikings.homework.dto.request;

import javax.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
public class LockerUpdateDto {

    @Size(min = 3, max = 16)
    private String name;

    private String timezone;
}
