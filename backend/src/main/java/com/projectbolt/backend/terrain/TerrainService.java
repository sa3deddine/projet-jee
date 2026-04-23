package com.projectbolt.backend.terrain;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class TerrainService {
    private final TerrainRepository terrainRepository;

    public TerrainService(TerrainRepository terrainRepository) {
        this.terrainRepository = terrainRepository;
    }

    public List<Terrain> findAll() {
        return terrainRepository.findAll();
    }

    public Terrain findById(String id) {
        return terrainRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Terrain introuvable"));
    }

    public Terrain create(Terrain terrain) {
        Instant now = Instant.now();
        terrain.setCreatedAt(now);
        terrain.setUpdatedAt(now);
        return terrainRepository.save(terrain);
    }

    public Terrain update(String id, Terrain payload) {
        Terrain existing = findById(id);
        existing.setNom(payload.getNom());
        existing.setDescription(payload.getDescription());
        existing.setTypeSurface(payload.getTypeSurface());
        existing.setLongueur(payload.getLongueur());
        existing.setLargeur(payload.getLargeur());
        existing.setCapacite(payload.getCapacite());
        existing.setAdresse(payload.getAdresse());
        existing.setGpsLat(payload.getGpsLat());
        existing.setGpsLng(payload.getGpsLng());
        existing.setTarifHoraire(payload.getTarifHoraire());
        existing.setStatut(payload.getStatut());
        existing.setPhotos(payload.getPhotos());
        existing.setEquipements(payload.getEquipements());
        existing.setGestionnaireId(payload.getGestionnaireId());
        existing.setUpdatedAt(Instant.now());
        return terrainRepository.save(existing);
    }

    public void delete(String id) {
        if (!terrainRepository.existsById(id)) {
            throw new IllegalArgumentException("Terrain introuvable");
        }
        terrainRepository.deleteById(id);
    }
}
