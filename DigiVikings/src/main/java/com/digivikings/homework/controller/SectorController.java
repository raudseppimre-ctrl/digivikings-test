package com.digivikings.homework.controller;

import com.digivikings.homework.dto.response.SectorTreeResponseDto;
import com.digivikings.homework.dto.response.SectorResponseDto;
import com.digivikings.homework.dto.request.UpdateSectorRequestDto;
import com.digivikings.homework.dto.request.CreateSectorRequestDto;
import com.digivikings.homework.entity.Sector;
import com.digivikings.homework.repository.SectorRepository;
import com.digivikings.homework.service.SectorService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

// ✅ ADD THIS:
import javax.validation.Valid;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/sectors")
@RequiredArgsConstructor
public class SectorController {
    private final SectorService sectorService;
    private final SectorRepository sectorRepository;

    // --- READ all sectors (Simple list) ---
    @GetMapping
    public List<SectorResponseDto> getAllSectors() {
        return sectorRepository.findAll().stream()
                .map(sector -> new SectorResponseDto(sector.getId(), sector.getName()))
                .collect(Collectors.toList());
    }

    // --- CREATE a new sector ---
    @PostMapping
    public Sector createSector(@Valid @RequestBody CreateSectorRequestDto request) {
        return sectorService.createSector(request.getName(), request.getParentId());
    }

    @GetMapping("/{id}")
    public SectorResponseDto getSector(@PathVariable Long id) {
        Sector sector = sectorRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Sector not found with id " + id));

        return new SectorResponseDto(sector.getId(), sector.getName());
    }

    // --- UPDATE sector ---
    @PutMapping("/{id}")
    public Sector updateSector(@PathVariable Long id, @Valid @RequestBody UpdateSectorRequestDto request) {
        Sector sector = sectorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Sector not found with id: " + id));

        sector.setName(request.getName());

        return sectorRepository.save(sector);
    }

    // --- DELETE a sector ---
    @DeleteMapping("/{id}")
    public void deleteSector(@PathVariable Long id) {
        sectorService.deleteSector(id); // ✅ call service method
    }

    // --- GET SECTOR TREE ---
    @GetMapping("/tree")
    public List<SectorTreeResponseDto> getSectorTree() {
        return sectorService.getSectorTree();
    }
}
