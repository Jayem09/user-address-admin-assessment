package com.assessment.users;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class UserControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void listsUsersWithNestedAddresses() throws Exception {
        mockMvc.perform(get("/api/users"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)))
                .andExpect(jsonPath("$[0].email").value("alex.rivera@example.com"))
                .andExpect(jsonPath("$[0].addresses", hasSize(2)));
    }

    @Test
    void updatesAUserProfile() throws Exception {
        UserProfileUpdate update = new UserProfileUpdate("alex.admin@example.com", "Alexandra", "Rivera");

        mockMvc.perform(put("/api/users/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(update)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("alex.admin@example.com"))
                .andExpect(jsonPath("$.firstName").value("Alexandra"))
                .andExpect(jsonPath("$.addresses", hasSize(2)));
    }

    @Test
    void addsUpdatesAndDeletesAUserAddress() throws Exception {
        Address address = new Address(null, "100 Mission Street", "Floor 2", "San Francisco", "CA", "94105", "USA");

        mockMvc.perform(post("/api/users/2/addresses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(address)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.addresses", hasSize(2)))
                .andExpect(jsonPath("$.addresses[1].line1").value("100 Mission Street"));

        Address updated = new Address(null, "101 Mission Street", "Floor 3", "San Francisco", "CA", "94105", "USA");

        mockMvc.perform(put("/api/users/2/addresses/101")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.addresses[1].line1").value("101 Mission Street"));

        mockMvc.perform(delete("/api/users/2/addresses/101"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.addresses", hasSize(1)));
    }
}
