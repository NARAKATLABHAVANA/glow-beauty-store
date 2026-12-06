package com.glowbeauty.authservice;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@SpringBootTest(properties = {
        "spring.datasource.url=jdbc:h2:mem:csrf-protection-tests;DB_CLOSE_DELAY=-1",
        "spring.datasource.driver-class-name=org.h2.Driver",
        "spring.datasource.username=sa",
        "spring.datasource.password=",
        "spring.jpa.database-platform=org.hibernate.dialect.H2Dialect"
})
@AutoConfigureMockMvc
class CsrfProtectionTests {
    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void rejectsStateChangingRequestsWithoutSessionToken() throws Exception {
        for (String endpoint : new String[] {
                "/api/auth/register",
                "/api/auth/login",
                "/api/auth/login/verify",
                "/api/auth/forgot-password",
                "/api/auth/reset-password",
                "/api/auth/logout",
                "/api/payments/cod",
                "/api/payments/create-order",
                "/api/payments/verify"
        }) {
            mockMvc.perform(post(endpoint)
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("{}"))
                    .andExpect(status().isForbidden());
        }

        mockMvc.perform(put("/api/account/shopping-data")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{}"))
                .andExpect(status().isForbidden());
    }

    @Test
    void acceptsTokenIssuedForSessionAndRejectsItWithoutThatSession() throws Exception {
        MvcResult tokenResponse = mockMvc.perform(get("/api/csrf"))
                .andExpect(status().isOk())
                .andReturn();
        JsonNode tokenBody = objectMapper.readTree(tokenResponse.getResponse().getContentAsString());
        String token = tokenBody.get("token").textValue();
        String headerName = tokenBody.get("headerName").textValue();
        MockHttpSession session = (MockHttpSession) tokenResponse.getRequest().getSession(false);

        assertNotNull(session);
        assertEquals("X-CSRF-TOKEN", headerName);

        mockMvc.perform(post("/api/payments/cod")
                .session(session)
                .header(headerName, token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{}"))
                .andExpect(status().isBadRequest());

        mockMvc.perform(post("/api/payments/cod")
                .header(headerName, token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{}"))
                .andExpect(status().isForbidden());
    }

    @Test
    void corsPreflightAllowsTheCsrfHeader() throws Exception {
        mockMvc.perform(options("/api/payments/cod")
                .header("Origin", "http://127.0.0.1:5502")
                .header("Access-Control-Request-Method", "POST")
                .header("Access-Control-Request-Headers", "content-type,x-csrf-token"))
                .andExpect(status().isOk());
    }
}
