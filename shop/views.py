from django.shortcuts import render

# Create your views here.
from rest_framework.response import Response
from rest_framework.decorators import api_view
from django.db.models import Q

from .models import Flower, Category
from .serializers import FlowerSerializer, CategorySerializer
from rest_framework import generics
from .models import ContactMessage
from .serializers import ContactMessageSerializer

@api_view(["GET"])
def categories_list(request):
    categories = Category.objects.all()
    return Response(CategorySerializer(categories, many=True).data)


@api_view(["GET"])
def home_featured(request):
    flowers = Flower.objects.filter(is_featured=True)[:8]
    return Response(FlowerSerializer(flowers, many=True).data)


@api_view(["GET"])
def flowers_list(request):
    qs = Flower.objects.all()

    q = request.GET.get("q", "")
    if q:
        qs = qs.filter(Q(name__icontains=q) | Q(description__icontains=q))

    category = request.GET.get("category", "")
    if category:
        qs = qs.filter(category__slug=category)

    flower_type = request.GET.get("type", "")
    if flower_type:
        qs = qs.filter(flower_type=flower_type)

    return Response(FlowerSerializer(qs, many=True).data)


@api_view(['GET'])
def flower_detail(request, flower_id):
    try:
        flower = Flower.objects.get(pk=flower_id)
    except Flower.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    serializer = FlowerSerializer(flower)
    return Response(serializer.data)


from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import ContactMessage
from .serializers import ContactMessageSerializer


@api_view(['POST'])
def contact_message_create(request):
    """
    Handle contact form submissions.
    Expected JSON body:
    {
        "name": "...",
        "email": "...",
        "message": "..."
    }
    """
    serializer = ContactMessageSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
