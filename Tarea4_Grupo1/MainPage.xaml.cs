using Microsoft.Maui.Controls;
using Microsoft.Maui.Controls.Xaml;

namespace Tarea4_MAUI
{
    public partial class MainPage : ContentPage
    {
        public MainPage()
        {
            InitializeComponent();

            // Cargar el index.html desde android_asset (ruta empaquetada en Platforms/Android/Assets/www)
            webview.Source = "file:///android_asset/www/index.html";
        }
    }
}
