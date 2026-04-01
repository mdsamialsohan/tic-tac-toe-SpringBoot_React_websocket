package com.samialsohan.storage;

import com.samialsohan.model.Game;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class GameStorage {
    private static Map<String, Game> games;
    private static GameStorage instance;
    private GameStorage(){
        games = new ConcurrentHashMap<>();
    }
    public static synchronized GameStorage getInstance()
    {
        if(instance == null){
            instance = new GameStorage();
        }
        return instance;
    }
    public Map<String, Game>getGames(){
        return games;
    }
    public void setGames(Game game){
        games.put(game.getGameId(), game);
    }
}
