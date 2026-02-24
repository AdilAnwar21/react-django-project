from django.shortcuts import render
from .models import Product, Order, OrderItem
from .serializers import ProductSerializer, OrderSerializer
#permissiona
from rest_framework import permissions

# Create your views here.

#make views more secure by adding permission classes
from rest_framework import generics
class ProductView(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [permissions.AllowAny]




class orderView(generics.ListCreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    # permission_classes = [permissions.AllowAny]


    def create_order(self,serializer):
        serializer.save()

class ProductAdd(generics.CreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    # permission_classes = [permissions.AllowAny]

    