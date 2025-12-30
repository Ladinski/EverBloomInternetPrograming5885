from django.contrib import admin
from .models import Category, Flower


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ("name",)


@admin.register(Flower)
class FlowerAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "flower_type", "price", "is_featured")
    list_filter = ("category", "flower_type", "is_featured")
    search_fields = ("name", "description", "care_info")
    prepopulated_fields = {"slug": ("name",)}


from django.contrib import admin
from .models import ContactMessage

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'created_at')
    search_fields = ('name', 'email', 'message')
    list_filter = ('created_at',)