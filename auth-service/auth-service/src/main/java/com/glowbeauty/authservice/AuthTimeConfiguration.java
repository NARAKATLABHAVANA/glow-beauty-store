package com.glowbeauty.authservice;

import java.time.Clock;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class AuthTimeConfiguration {
    @Bean
    Clock authClock() {
        return Clock.systemUTC();
    }
}
