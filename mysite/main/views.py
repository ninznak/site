from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from django.utils import timezone
from django.db.models import Q
from .forms import ContactForm
from .models import NewsArticle


def home(request):
    return render(request, 'main/home.html')


def about(request):
    return render(request, 'main/about.html')


def contact(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Сообщение отправлено!')
            return redirect('contact')
    else:
        form = ContactForm()
    return render(request, 'main/contact.html', {'form': form})


def scan(request):
    return render(request, 'main/scan.html')


def sculpting(request):
    return render(request, 'main/sculpting.html')


def news_list(request):
    now = timezone.now()
    articles = NewsArticle.objects.filter(
        is_published=True
    ).filter(
        Q(published_at__isnull=True) | Q(published_at__lte=now)
    ).order_by('-published_at', '-created_at')[:20]
    return render(request, 'main/news_list.html', {'articles': articles})


def news_detail(request, slug):
    now = timezone.now()
    article = get_object_or_404(
        NewsArticle.objects.filter(
            is_published=True
        ).filter(
            Q(published_at__isnull=True) | Q(published_at__lte=now)
        ),
        slug=slug
    )
    return render(request, 'main/news_detail.html', {'article': article})


def forum(request):
    return render(request, 'main/forum.html')


def market(request):
    return render(request, 'main/market.html')
