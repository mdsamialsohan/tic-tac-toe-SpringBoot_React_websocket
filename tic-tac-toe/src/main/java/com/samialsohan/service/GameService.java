package com.samialsohan.service;

import com.samialsohan.exception.InvalidGameException;
import com.samialsohan.exception.InvalidParamException;
import com.samialsohan.exception.NotFoundException;
import com.samialsohan.model.Game;
import com.samialsohan.model.GamePlay;
import com.samialsohan.model.Player;
import com.samialsohan.model.TicToe;
import com.samialsohan.storage.GameStorage;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

import static com.samialsohan.model.GameStatus.*;

@Service
@AllArgsConstructor
public class GameService {

    public Game createGame(Player player) {
        Game game = new Game();
        game.setBoard(new int[3][3]);
        game.setGameId(UUID.randomUUID().toString());
        game.setPlayer1(player);
        game.setStatus(NEW);
        game.setCurrentTurn(TicToe.X);
        GameStorage.getInstance().setGames(game);
        return game;
    }

    public Game connectToGame(Player player2, String gameId) throws InvalidParamException, InvalidGameException {
        if (!GameStorage.getInstance().getGames().containsKey(gameId)) {
            throw new InvalidParamException("Game with provided id does not exist!");
        }
        Game game = GameStorage.getInstance().getGames().get(gameId);
        if (game.getPlayer2() != null) {
            throw new InvalidGameException("Game is already full");
        }
        game.setPlayer2(player2);
        game.setStatus(IN_PROGRESS);
        GameStorage.getInstance().setGames(game);
        return game;
    }

    public Game connectToRandomGame(Player player) {
        Optional<Game> optionalGame = GameStorage.getInstance().getGames().values().stream()
                .filter(g -> g.getStatus().equals(NEW) && g.getPlayer2() == null)
                .findFirst();

        Game game;

        if (optionalGame.isPresent()) {
            game = optionalGame.get();
            game.setPlayer2(player);
            game.setStatus(IN_PROGRESS);
            GameStorage.getInstance().setGames(game);
        } else {
            game = new Game();
            game.setBoard(new int[3][3]);
            game.setGameId(UUID.randomUUID().toString());
            game.setPlayer1(player);
            game.setStatus(NEW);
            game.setCurrentTurn(TicToe.X);
            GameStorage.getInstance().setGames(game);
        }

        return game;
    }

    public Game gamePlay(GamePlay gamePlay) throws NotFoundException, InvalidGameException {
        if (!GameStorage.getInstance().getGames().containsKey(gamePlay.getGameId())) {
            throw new NotFoundException("Game not found");
        }

        Game game = GameStorage.getInstance().getGames().get(gamePlay.getGameId());

        if (game.getStatus().equals(FINISHED) || game.getStatus().equals(DRAW)) {
            throw new InvalidGameException("Game is already finished");
        }

        if (game.getStatus().equals(NEW)) {
            throw new InvalidGameException("Game has not started yet - waiting for second player");
        }

        // Validate coordinates
        int x = gamePlay.getCoordinateX();
        int y = gamePlay.getCoordinateY();
        if (x < 0 || x > 2 || y < 0 || y > 2) {
            throw new InvalidGameException("Coordinates must be between 0 and 2");
        }

        // Validate it is the correct player's turn
        if (gamePlay.getType() != game.getCurrentTurn()) {
            throw new InvalidGameException("It is " + game.getCurrentTurn().name() + "'s turn");
        }

        // Validate the cell is not already occupied
        int[][] board = game.getBoard();
        if (board[x][y] != 0) {
            throw new InvalidGameException("Cell (" + x + ", " + y + ") is already occupied");
        }

        board[x][y] = gamePlay.getType().getValue();

        if (checkWinner(board, TicToe.X)) {
            game.setWinner(TicToe.X);
            game.setStatus(FINISHED);
            game.setPlayer1Wins(game.getPlayer1Wins() + 1);
        } else if (checkWinner(board, TicToe.O)) {
            game.setWinner(TicToe.O);
            game.setStatus(FINISHED);
            game.setPlayer2Wins(game.getPlayer2Wins() + 1);
        } else if (isBoardFull(board)) {
            game.setStatus(DRAW);
            game.setDrawCount(game.getDrawCount() + 1);
        } else {
            // Advance turn
            game.setCurrentTurn(game.getCurrentTurn() == TicToe.X ? TicToe.O : TicToe.X);
        }

        GameStorage.getInstance().setGames(game);
        return game;
    }

    private boolean checkWinner(int[][] board, TicToe tictoe) {
        int v = tictoe.getValue();

        for (int i = 0; i < 3; i++) {
            if (board[i][0] == v && board[i][1] == v && board[i][2] == v) return true;
        }

        for (int j = 0; j < 3; j++) {
            if (board[0][j] == v && board[1][j] == v && board[2][j] == v) return true;
        }

        if (board[0][0] == v && board[1][1] == v && board[2][2] == v) return true;
        if (board[0][2] == v && board[1][1] == v && board[2][0] == v) return true;

        return false;
    }

    public Game restartGame(String gameId) throws NotFoundException, InvalidGameException {
        if (!GameStorage.getInstance().getGames().containsKey(gameId)) {
            throw new NotFoundException("Game not found");
        }

        Game game = GameStorage.getInstance().getGames().get(gameId);

        if (!game.getStatus().equals(FINISHED) && !game.getStatus().equals(DRAW)) {
            throw new InvalidGameException("Can only restart a finished or drawn game");
        }

        // Alternate who goes first each round
        TicToe nextFirst = game.getCurrentTurn() == TicToe.X ? TicToe.O : TicToe.X;

        game.setBoard(new int[3][3]);
        game.setWinner(null);
        game.setStatus(IN_PROGRESS);
        game.setCurrentTurn(nextFirst);

        GameStorage.getInstance().setGames(game);
        return game;
    }

    private boolean isBoardFull(int[][] board) {
        for (int[] row : board) {
            for (int cell : row) {
                if (cell == 0) return false;
            }
        }
        return true;
    }
}