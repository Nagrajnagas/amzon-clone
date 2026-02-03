from django.shortcuts import render
from rest_framework import generics
from.serializers import ProductSerializer
from rest_framework.permissions import AllowAny
from .models import *

# Create your views here.

class ProductList(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [AllowAny] # Anyone can browse products!
    
    def get_serializer_context(self):
        return {'request':self.request}
