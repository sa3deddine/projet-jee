package com.projectbolt.backend.terrain;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "terrains")
public class Terrain {
    @Id
    private String id;

    @NotBlank
    private String nom;

    private String description;

    @NotNull
    private SurfaceType typeSurface;

    private double longueur;
    private double largeur;
    private int capacite;

    @NotBlank
    private String adresse;

    private Double gpsLat;
    private Double gpsLng;
    private double tarifHoraire;

    @Builder.Default
    private TerrainStatus statut = TerrainStatus.ACTIF;

    @Builder.Default
    private List<String> photos = new ArrayList<>();

    @Builder.Default
    private List<String> equipements = new ArrayList<>();

    private String gestionnaireId;

    @Builder.Default
    private Instant createdAt = Instant.now();

    @Builder.Default
    private Instant updatedAt = Instant.now();
}
