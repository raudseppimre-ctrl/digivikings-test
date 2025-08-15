package com.digivikings.homework.controller;

import com.digivikings.homework.entity.Sector;
import com.digivikings.homework.entity.UserSectorSelection;
import com.digivikings.homework.repository.SectorRepository;
import com.digivikings.homework.repository.UserSectorSelectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/user/sectors")
@RequiredArgsConstructor
public class UserSectorController {

    private final UserSectorSelectionRepository userSectorSelectionRepository;
    private final SectorRepository sectorRepository;

    @PostMapping("/{username}")
    public UserSectorSelection saveUserSectors(@PathVariable String username, @RequestBody List<Long> sectorIds) {
        List<Sector> sectors = sectorRepository.findAllById(sectorIds);

        UserSectorSelection userSelection = userSectorSelectionRepository.findByUsername(username)
                .orElse(new UserSectorSelection());

        userSelection.setUsername(username);
        userSelection.setSectors(sectors);

        return userSectorSelectionRepository.save(userSelection);
    }

    @GetMapping("/{username}")
    public UserSectorSelection getUserSectors(@PathVariable String username) {
        return userSectorSelectionRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public List<UserSectorSelection> getAllUsers() {
        return userSectorSelectionRepository.findAll();
    }

    @DeleteMapping("/{username}")
    public void deleteUser(@PathVariable String username) {
        userSectorSelectionRepository.findByUsername(username)
            .ifPresent(userSectorSelectionRepository::delete);
    }
}
