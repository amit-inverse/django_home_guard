from django.urls import path
from . import views

urlpatterns = [
    path('landing/<slug:slug>/', views.get_landing),
    path('checkout/<slug:slug>/', views.checkout),
]