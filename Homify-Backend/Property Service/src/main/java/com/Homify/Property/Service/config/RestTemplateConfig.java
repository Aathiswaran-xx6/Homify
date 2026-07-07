package com.Homify.Property.Service.config;


import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

@Configuration // ⭐ tells Spring this is configuration class
public class RestTemplateConfig {

    @Bean // ⭐ Spring will create this object automatically
    public RestTemplate restTemplate() {

        // this object will be injected wherever needed
        return new RestTemplate();
    }
}
