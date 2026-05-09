package com.lanx.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

/**
 * 测试控制器
 */
@RestController
@RequestMapping("/api/test")
public class TestController {

    /**
     * 测试接口 - 不受任何拦截器/鉴权影响
     */
    @GetMapping("/love")
    public Map<String, Object> love() {
        Map<String, Object> result = new HashMap<>();
        result.put("love", true);
        return result;
    }
}
