package com.digivikings.homework.repository;

import com.digivikings.homework.entity.UserSectorSelection;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserSectorSelectionRepository extends JpaRepository<UserSectorSelection, Long> {
    Optional<UserSectorSelection> findByUsername(String username);
}
