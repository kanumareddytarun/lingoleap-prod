from django.contrib import admin
from django.urls import path, include, re_path
from django.views.generic import TemplateView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
    # Catch-all pattern to serve the React app
    # This matches any path NOT matched above and serves index.html
    re_path(r'^.*$', TemplateView.as_view(template_name='index.html')),
]