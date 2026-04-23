package com.projectbolt.backend.terrain;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface TerrainRepository extends MongoRepository<Terrain, String> {
}
