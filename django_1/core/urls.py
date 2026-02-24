from django.urls import path
from .views import ProductAdd, ProductView,orderView


urlpatterns = [
    path('products/', ProductView.as_view(), name='product-list'),
    path('orders/', orderView.as_view(), name='order-list'),
    path('products/add', ProductAdd.as_view(), name='product-add'),
]
