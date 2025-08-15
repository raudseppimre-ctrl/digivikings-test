package com.digivikings.homework.service;

import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import java.util.Map;
import java.util.HashMap;
import java.util.ArrayList;
import java.util.stream.Collectors;
import java.util.List;

import com.digivikings.homework.entity.Sector;
import com.digivikings.homework.entity.SectorClosure;
import com.digivikings.homework.repository.SectorRepository;
import com.digivikings.homework.dto.response.SectorTreeResponseDto;
import com.digivikings.homework.repository.SectorClosureRepository;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SectorService {

    private final SectorRepository sectorRepository;
    private final SectorClosureRepository sectorClosureRepository;

    @Transactional
    public Sector createSector(String name, Long parentId) {
        Sector newSector = new Sector();
        newSector.setName(name);

        if (parentId != null) {
            Sector parent = sectorRepository.findById(parentId)
                .orElseThrow(() -> new RuntimeException("Parent sector not found with id: " + parentId));
            newSector.setParent(parent);
        }

        Sector savedSector = sectorRepository.saveAndFlush(newSector);

        insertIntoClosure(savedSector);

        return savedSector;
    }

    private void insertIntoClosure(Sector sector) {
        // 2.1 Save self-reference
        SectorClosure selfClosure = new SectorClosure();
        selfClosure.setAncestor(sector);
        selfClosure.setDescendant(sector);
        selfClosure.setDepth(0);
        sectorClosureRepository.save(selfClosure);

        // 2.2 Save ancestor paths if parent exists
        if (sector.getParent() != null) {
            List<SectorClosure> parentPaths = sectorClosureRepository.findByDescendant(sector.getParent());
            for (SectorClosure parentPath : parentPaths) {
                SectorClosure closure = new SectorClosure();
                closure.setAncestor(parentPath.getAncestor());
                closure.setDescendant(sector);
                closure.setDepth(parentPath.getDepth() + 1);
                sectorClosureRepository.save(closure);
            }
        }
    }


    @Transactional
    public void deleteSector(Long id) {
        if (!sectorRepository.existsById(id)) {
            throw new RuntimeException("Sector not found with id: " + id);
        }

        sectorClosureRepository.deleteByAncestorIdOrDescendantId(id, id);
        sectorRepository.deleteById(id);
    }

    public List<SectorTreeResponseDto> getSectorTree() {
        List<Sector> sectors = sectorRepository.findAll();
        List<SectorClosure> closures = sectorClosureRepository.findAll();

        Map<Long, SectorTreeResponseDto> nodeMap = new HashMap<>();

        for (Sector sector : sectors) {
            nodeMap.put(
                sector.getId(),
                new SectorTreeResponseDto(sector.getId(), sector.getName(), new ArrayList<>())
            );
        }

        for (SectorClosure closure : closures) {
            if (closure.getDepth() == 1) {
                SectorTreeResponseDto parentNode = nodeMap.get(closure.getAncestor().getId());
                SectorTreeResponseDto childNode = nodeMap.get(closure.getDescendant().getId());
                if (parentNode != null && childNode != null) {
                    parentNode.getChildren().add(childNode);
                }
            }
        }

        return nodeMap.values().stream()
                .filter(node -> closures.stream().noneMatch(closure ->
                    closure.getDescendant().getId().equals(node.getId()) && closure.getDepth() == 1
                ))
                .collect(Collectors.toList());
    }
}
