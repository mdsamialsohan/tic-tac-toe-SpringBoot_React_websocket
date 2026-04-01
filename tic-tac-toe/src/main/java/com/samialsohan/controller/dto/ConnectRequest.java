package com.samialsohan.controller.dto;

import com.samialsohan.model.Player;
import lombok.Data;

@Data
public class ConnectRequest {
    private Player player;
    private String gameId;
}
