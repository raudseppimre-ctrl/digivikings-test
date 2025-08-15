package com.digivikings.homework.repository;

import com.digivikings.homework.entity.SectorClosure;
import com.digivikings.homework.entity.Sector;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SectorClosureRepository extends JpaRepository<SectorClosure, Long> {
    List<SectorClosure> findByAncestor(Sector ancestor);
    List<SectorClosure> findByDescendant(Sector descendant);
    List<SectorClosure> findByAncestorId(Long ancestorId);
    void deleteByAncestorIdOrDescendantId(Long ancestorId, Long descendantId);
}
