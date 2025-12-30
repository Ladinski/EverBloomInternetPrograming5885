from django.urls import path
from . import views
from .views import contact_message_create

urlpatterns = [
    path('api/categories/', views.categories_list),
    path('api/flowers/', views.flowers_list),
    path('api/flowers/<int:flower_id>/', views.flower_detail),
    path('api/home/featured/', views.home_featured),
    path('contact/', contact_message_create, name='contact-create'),
]