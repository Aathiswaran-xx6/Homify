package com.Homify.Api.Gateway.config;

import com.Homify.Api.Gateway.filter.JwtAuthFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity;
import org.springframework.security.config.web.server.SecurityWebFiltersOrder;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.web.server.SecurityWebFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsConfigurationSource;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;
import org.springframework.web.util.pattern.PathPatternParser;

import java.util.Arrays;
import java.util.Collections;

@Configuration
@EnableWebFluxSecurity
public class GatewaySecurityConfig {

    @Bean
    public SecurityWebFilterChain securityFilterChain(
            ServerHttpSecurity http,
            JwtAuthFilter jwtAuthFilter) {

        return http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable())
                .authorizeExchange(exchange -> exchange

                        // ---------- PUBLIC ----------
                        .pathMatchers(HttpMethod.OPTIONS).permitAll()
                        .pathMatchers(
                                "/users/register",
                                "/users/login",
                                "/users/forgot-password",
                                "/users/reset-password"
                        ).permitAll()

                        // ---------- PROPERTY ----------
                        .pathMatchers(HttpMethod.POST, "/properties")
                        .hasRole("OWNER")

                        .pathMatchers(HttpMethod.PATCH, "/properties/**")
                        .hasRole("OWNER")

                        .pathMatchers(HttpMethod.DELETE, "/properties/**")
                        .hasRole("OWNER")

                        .pathMatchers(HttpMethod.PUT, "/properties/*/book")
                        .hasRole("OWNER")

                        .pathMatchers(HttpMethod.GET, "/properties/**")
                        .authenticated()

                        // ---------- BOOKINGS ----------
                        .pathMatchers(HttpMethod.POST, "/bookings/create")
                        .hasRole("USER")

                        .pathMatchers("/bookings/*/approve")
                        .hasRole("OWNER")

                        .pathMatchers("/bookings/*/reject")
                        .hasRole("OWNER")

                        .pathMatchers("/bookings/*/cancel")
                        .hasRole("USER")

                        .pathMatchers("/bookings/owner/**")
                        .hasRole("OWNER")

                        .pathMatchers("/bookings/user/**")
                        .hasRole("USER")

                        // ---------- USERS ----------
                        .pathMatchers("/users/change-password")
                        .authenticated()

                        .pathMatchers(HttpMethod.GET, "/users/**")
                        .authenticated()

                        .pathMatchers(HttpMethod.PUT, "/users/**")
                        .authenticated()

                        .pathMatchers(HttpMethod.DELETE, "/users/**")
                        .authenticated()

                        // ---------- DEFAULT ----------
                        .anyExchange().authenticated()
                )

                // 🔥 JWT FILTER ATTACHED HERE
                .addFilterAt(jwtAuthFilter, SecurityWebFiltersOrder.AUTHENTICATION)

                .build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(Collections.singletonList("http://localhost:3000"));
        config.setAllowedHeaders(Arrays.asList("Origin", "Content-Type", "Accept", "Authorization"));
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource(new PathPatternParser());
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
