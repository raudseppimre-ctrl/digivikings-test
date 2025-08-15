package com.digivikings.homework.entity;

import javax.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class SectorClosure {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "ancestor_id", nullable = false)
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Sector ancestor;

    @ManyToOne
    @JoinColumn(name = "descendant_id", nullable = false)
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Sector descendant;

    @Column(nullable = false)
    private int depth;
}
