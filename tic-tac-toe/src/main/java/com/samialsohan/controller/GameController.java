package com.samialsohan.controller;

import com.samialsohan.exception.InvalidGameException;
import com.samialsohan.exception.InvalidParamException;
import com.samialsohan.exception.NotFoundException;
import com.samialsohan.model.Game;
import com.samialsohan.model.GamePlay;
import com.samialsohan.model.Player;
import com.samialsohan.controller.dto.ConnectRequest;
import com.samialsohan.service.GameService;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@Slf4j
@AllArgsConstructor
@RequestMapping("/game")
public class GameController {
    private final GameService gameService;
    private final SimpMessagingTemplate simpMessagingTemplate;
    @PostMapping("/start")
    public ResponseEntity<Game> start(@RequestBody Player player){
        log.info("Start Game Request: {}", player);
        return ResponseEntity.ok(gameService.createGame(player));
    }
    @PostMapping("/connect")
    public ResponseEntity<Game> connect(@RequestBody ConnectRequest request) throws InvalidParamException, InvalidGameException {
        log.info("Connect Request: {}", request);
        return ResponseEntity.ok(gameService.connectToGame(request.getPlayer(), request.getGameId()));
    }
    @PostMapping("/connect/random")
    public ResponseEntity<Game> connectRandom(@RequestBody Player player) {
        log.info("Connect Random: {}", player);
        return ResponseEntity.ok(gameService.connectToRandomGame(player));
    }
    @PostMapping("/gameplay")
    public ResponseEntity<Game> gamePlay(@RequestBody GamePlay request) throws NotFoundException, InvalidGameException {
        log.info("gamePlay: {}", request);
        Game game = gameService.gamePlay(request);
        simpMessagingTemplate.convertAndSend("/topic/game-progress" + game.getGameId(), game);
        return ResponseEntity.ok(game);
    }

    @PostMapping("/restart/{gameId}")
    public ResponseEntity<Game> restart(@PathVariable String gameId) throws NotFoundException, InvalidGameException {
        log.info("Restart Game Request: {}", gameId);
        Game game = gameService.restartGame(gameId);
        simpMessagingTemplate.convertAndSend("/topic/game-progress" + game.getGameId(), game);
        return ResponseEntity.ok(game);
    }
}
