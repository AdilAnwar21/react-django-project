from rest_framework import serializers
from django.db import transaction   
from django.contrib.auth.models import User
# from .models import Post
from .models import Product, Order, OrderItem
import uuid

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'


class OrderSerializer(serializers.ModelSerializer):
    product_id = serializers.IntegerField(write_only=True)
    quantity = serializers.IntegerField(write_only=True)

    

    class Meta:
        model = Order
        fields = [
            'id','total_price','status','product_id','quantity'
        ]

        read_only_fields = ['total_price','user','status']
    def create(self, validated_data):
        print(validated_data,'validated data')
        product_id = validated_data.get('product_id')
        quantity = validated_data.get('quantity')
        u_key = validated_data.get('u_key',uuid.uuid4())

        user = None
        print(user,'this is the user')
        if not user:
            user = User.objects.first()  # Fallback to the first user if no authenticated user is found
            print(user,'this is the user')

        #check for existing order
        exisiting_order = Order.objects.filter(
            u_key = u_key
        ).first()

        if exisiting_order:
            return exisiting_order
        
        with transaction.atomic():
            product= Product.objects.select_for_update().get(id=product_id)
            print(product,'product')
            if product.stock_count < quantity:
                raise serializers.ValidationError('Not enough stock available')
            

            order = Order.objects.create(
                user=user,
                total_price=product.price * quantity,
                status='COMPLETED',
                u_key=u_key
            )
            OrderItem.objects.create(order=order, product=product, quantity=quantity,price = product.price)

            product.stock_count -= quantity
            product.save()
            return order

        
        # order = Order.objects.create(**validated_data)
        # OrderItem.objects.create(order=order, product_id=product_id, quantity=quantity)
        # return order


