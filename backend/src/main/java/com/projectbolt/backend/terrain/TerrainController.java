package com.projectbolt.backend.terrain;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/terrains")
public class TerrainController {
    private final TerrainService terrainService;

    public TerrainController(TerrainService terrainService) {
        this.terrainService = terrainService;
    }

    @GetMapping
    public List<Terrain> list() {
        return terrainService.findAll();
    }

    @GetMapping("/{id}")
    public Terrain get(@PathVariable String id) {
        return terrainService.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Terrain create(@Valid @RequestBody Terrain terrain) {
        return terrainService.create(terrain);
    }

    @PutMapping("/{id}")
    public Terrain update(@PathVariable String id, @Valid @RequestBody Terrain terrain) {
        return terrainService.update(id, terrain);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id) {
        terrainService.delete(id);
    }
}
