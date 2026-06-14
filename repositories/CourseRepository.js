// repositories/CourseRepository.js

const Course = require("../models/Course");

class CourseRepository {

    constructor() {
        this.cache = null;
        this.cacheTime = null;
        this.CACHE_TTL = 60 * 1000; // 60 seconds
    }

    isCacheValid() {
        return this.cache !== null && (Date.now() - this.cacheTime) < this.CACHE_TTL;
    }

    clearCache() {
        this.cache = null;
        this.cacheTime = null;
        console.log("[Cache] Course cache cleared");
    }

    async getAll() {
        if (this.isCacheValid()) {
            console.log("[Cache] Returning cached courses");
            return this.cache;
        }

        console.log("[Cache] Cache miss — querying database");
        const courses = await Course.findAll({
            attributes: ["id", "name", "fee", "description"]
        });

        this.cache = courses;
        this.cacheTime = Date.now();
        console.log(`[Cache] Cached ${courses.length} course(s)`);
        return courses;
    }

    async create(data) {
        const course = await Course.create(data);
        this.clearCache();
        return course;
    }

}

module.exports = new CourseRepository();