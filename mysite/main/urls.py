from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('contact/', views.contact, name='contact'),
    path('scan/', views.scan, name='scan'),
    path('sculpting/', views.sculpting, name='sculpting'),
    path('news/', views.news_list, name='news_list'),
    path('news/<slug:slug>/', views.news_detail, name='news_detail'),
    path('forum/', views.forum, name='forum'),
    path('market/', views.market, name='market'),
]
