from django.db import models


class Category(models.Model):
    name = models.CharField(max_length=80, unique=True)
    slug = models.SlugField(max_length=100, unique=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class Flower(models.Model):
    FLOWER_TYPES = [
        ("bouquet", "Bouquet"),
        ("single", "Single"),
        ("plant", "Plant"),
        ("arrangement", "Arrangement"),
    ]

    name = models.CharField(max_length=120)
    slug = models.SlugField(max_length=140, unique=True)

    price = models.DecimalField(max_digits=8, decimal_places=2)

    # Keep it simple: store image URL (Angular can use assets or hosted images)
    image_url = models.URLField(blank=True)

    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name="flowers")
    flower_type = models.CharField(max_length=20, choices=FLOWER_TYPES)

    description = models.TextField(blank=True)
    care_info = models.TextField(blank=True)

    is_featured = models.BooleanField(default=False)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name



class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.email}"