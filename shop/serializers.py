from rest_framework import serializers
from .models import Category, Flower, ContactMessage


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug"]


class FlowerSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)

    class Meta:
        model = Flower
        fields = [
            "id",
            "name",
            "slug",
            "price",
            "image_url",
            "category",
            "flower_type",
            "description",
            "care_info",
            "is_featured",
        ]




class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'message', 'created_at']
        read_only_fields = ['id', 'created_at']