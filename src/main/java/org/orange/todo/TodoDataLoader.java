package org.orange.todo;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class TodoDataLoader implements CommandLineRunner {
    private final TodoRepository repo;

    public TodoDataLoader(TodoRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) throws Exception {
        if (repo.count() == 0) {
            repo.save(new Todo("Buy coffee", false, Priority.low));
            repo.save(new Todo("Write workshop slides", false, Priority.high));
            repo.save(new Todo("Demo Angular features", false, Priority.medium));
            System.out.println("Loaded sample todos");
        }
    }
}
