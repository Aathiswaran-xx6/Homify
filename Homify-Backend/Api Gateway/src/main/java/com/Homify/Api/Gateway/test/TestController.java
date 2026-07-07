package com.Homify.Api.Gateway.test;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/gateway-test")
    public String test() {
        return "GATEWAY OK";
    }
}
