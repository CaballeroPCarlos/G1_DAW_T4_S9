package com.example.carritowebview;

import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient; // Import necesario

import androidx.appcompat.app.AppCompatActivity;import androidx.core.view.WindowInsetsCompat;

public class MainActivity extends AppCompatActivity {

    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        // 1. Inicializar WebView
        webView = findViewById(R.id.webview);

        // 2. Configurar WebViewClient y WebChromeClient
        webView.setWebViewClient(new WebViewClient()); // permite navegar internamente
        webView.setWebChromeClient(new WebChromeClient()); // permite alert, confirm, prompt

        // 3. Configurar ajustes
        WebSettings webSettings = webView.getSettings();
        webSettings.setJavaScriptEnabled(true); // habilitar JavaScript

        // 4. Cargar archivo HTML
        webView.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onBackPressed() {
        // Permite navegar hacia atrás dentro del historial del WebView
        if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
