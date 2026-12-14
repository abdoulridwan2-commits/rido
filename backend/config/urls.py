from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from django.http import JsonResponse
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

def accueil_api(request):
    return JsonResponse(
        {
            "message": "API rido v1",
            "annonces": request.build_absolute_uri("/api/annonces"),
            "categories": request.build_absolute_uri("/api/categories"),
            "unites": request.build_absolute_uri("/api/unites"),
            "profils": request.build_absolute_uri("/api/profils"),
        }
    )


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("comptes.urls")),
    path("api/", include("annonces.urls")),
    path("api/schema", SpectacularAPIView.as_view(), name="schema"),
    path("api/docs", SpectacularSwaggerView.as_view(url_name="schema"), name="docs"),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)