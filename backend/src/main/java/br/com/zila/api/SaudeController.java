package br.com.zila.api;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class SaudeController {

    @GetMapping("/saude")
    public Map<String, String> saude() {
        return Map.of("app", "zila", "status", "ok");
    }
}
